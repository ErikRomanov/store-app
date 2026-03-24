import { createContext } from "react";

interface CartContextValue {
  count: number;
  setCount: (n: number) => void;
}

export const CartContext = createContext<CartContextValue | undefined>(
  undefined,
);
