import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product } from '../types';
import { useToast } from './ToastContext';

interface CartContextType {
  items: CartItem[];
  addToCart: (
    product: Product,
    size?: "Small" | "Medium" | "Large",
    quantity?: number,
    hasGreetingCard?: boolean,
    greetingCardRecipient?: string,
    greetingCardMessage?: string
  ) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, newQuantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  cartCount: number;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  appliedPromo: string | null;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'lily_florist_cart_v1';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [items]);

  const addToCart = (
    product: Product,
    size: "Small" | "Medium" | "Large" = "Medium",
    quantity: number = 1,
    hasGreetingCard: boolean = false,
    greetingCardRecipient?: string,
    greetingCardMessage?: string
  ) => {
    // Size multiplier
    let adjustedPrice = product.price;
    if (size === "Small") adjustedPrice = Math.round(product.price * 0.85);
    if (size === "Large") adjustedPrice = Math.round(product.price * 1.25);

    const itemId = `${product.id}-${size}-${hasGreetingCard ? 'card' : 'nocard'}-${greetingCardMessage ? encodeURIComponent(greetingCardMessage.slice(0, 10)) : ''}`;

    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => item.id === itemId);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [
        ...prevItems,
        {
          id: itemId,
          productId: product.id,
          product,
          size,
          price: adjustedPrice,
          quantity,
          hasGreetingCard,
          greetingCardRecipient,
          greetingCardMessage,
        },
      ];
    });

    showToast("Added to your bouquet bag 🌷", "heart");
  };

  const removeFromCart = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
    showToast("Item removed from bouquet bag", "info");
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: newQuantity } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedPromo(null);
  };

  const applyPromoCode = (code: string): boolean => {
    const clean = code.trim().toUpperCase();
    if (clean === "BLOOM10" || clean === "LILYLOVE" || clean === "WELCOME10") {
      setAppliedPromo(clean);
      showToast(`Promo '${clean}' applied! Diskon 10% 🌸`, "success");
      return true;
    }
    showToast("Invalid promo code. Coba kode 'BLOOM10'", "info");
    return false;
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    showToast("Promo code removed", "info");
  };

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 ? (subtotal >= 500000 ? 0 : 25000) : 0;
  const discount = appliedPromo ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal + deliveryFee - discount);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        cartCount,
        subtotal,
        deliveryFee,
        discount,
        total,
        appliedPromo,
        applyPromoCode,
        removePromoCode,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
