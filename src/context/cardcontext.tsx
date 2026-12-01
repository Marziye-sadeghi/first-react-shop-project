import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";
import type {ReactNode} from 'react';
type CartItem = {
  productId: number;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  addToCart: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  increaseQuantity: (productId: number) => void;
  deleteFromCart: (productId: number) => void;
};

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [items, setItems] = useState<CartItem[]>(() => {
  const savedCart = localStorage.getItem("cart");

  return savedCart ? JSON.parse(savedCart) : [];
});
  useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(items));
}, [items]);
  const addToCart = (
  productId: number,
  quantity: number
) => {
  setItems((prev) => {

    const existingItem = prev.find(
      (item) => item.productId === productId
    );

    if (existingItem) {
      return prev.map((item) =>
        item.productId === productId
          ? {
              ...item,
              quantity: item.quantity + quantity
            }
          : item
      );
    }

    return [...prev, { productId, quantity }];
  });
  
};
const removeFromCart = (productId: number) => {
  setItems((prev) =>
    prev
      .map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
};
const increaseQuantity = (productId: number) => {
  setItems((prev) =>
    prev.map((item) =>
      item.productId === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  );
};
const deleteFromCart = (productId: number) => {
  setItems((prev) =>
    prev.filter((item) => item.productId !== productId)
  );
};
  return (
    <CartContext.Provider value={{ items, addToCart,
    removeFromCart, increaseQuantity, deleteFromCart}}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("CartProvider missing");
  }

  return context;
};