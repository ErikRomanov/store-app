import type { FC, ReactNode } from "react";
import { CartContext } from "../../context/CartContext";


export const CartProvider: FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <CartContext.Provider value={{ count, setCount }}>
      {children}
    </CartContext.Provider>
  );
};
