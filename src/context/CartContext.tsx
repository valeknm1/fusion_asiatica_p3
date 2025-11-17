import { createContext, useState, ReactNode } from "react";
import { Producto } from "../data/productos";

interface CartItem {
  id: number; 
  name: string; 
  image: string; 
  price: number; 
  quantity: number; 
}

interface CartContextType {
  cart: CartItem[]; // Lista de elementos en el carrito.
  addToCart: (product: Producto) => void; // Agrega un producto al carrito.
  removeFromCart: (id: number) => void; // Quita un producto del carrito por su ID.
  updateQuantity: (id: number, quantity: number) => void; // Cambia la cantidad de un producto.
  clearCart: () => void; // Vacía todo el carrito.
}

export const CartContext = createContext<CartContextType>({
  cart: [], // Lista vacía por defecto.
  addToCart: () => {}, // Función vacía por defecto.
  removeFromCart: () => {}, // Función vacía por defecto.
  updateQuantity: () => {}, // Función vacía por defecto.
  clearCart: () => {}, // Función vacía por defecto.
});

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Producto) => {
    const exists = cart.find((item) => item.id === product.id); // Busca si el producto ya está en el carrito.
    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 } // Copia el elemento y suma 1 a la cantidad.
            : item // Deja los otros elementos igual.
        )
      );
    } else {
      setCart([...cart, { id: product.id, name: product.name, image: product.image, price: product.price, quantity: 1 }]);
    }
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      setCart(
        cart.map((item) =>
          item.id === id ? { ...item, quantity } : item // Cambia la cantidad solo del producto con ese ID.
        )
      );
    }
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter((item) => item.id !== id)); // Filtra la lista, quitando el producto con ese ID.
  };

  const clearCart = () => setCart([]); // Pone la lista en vacía.

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart }}>
      {children} {/* Los componentes hijos van aquí. */}
    </CartContext.Provider>
  );
};
