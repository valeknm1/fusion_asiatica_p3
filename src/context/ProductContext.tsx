import { createContext, useState, ReactNode, useEffect } from "react";
import { Producto } from "../data/productos";
import productos from "../data/productos";

interface ProductContextType {
  productos: Producto[]; // La lista de productos.
  addProducto: (product: Omit<Producto, 'id'>) => void; // Función para agregar un producto (sin ID, se genera automáticamente).
  removeProducto: (id: number) => void; // Función para eliminar un producto por su ID.
  updateStock: (id: number, stock: number) => void; // Función para cambiar el stock de un producto.
}

export const ProductContext = createContext<ProductContextType>({
  productos: [], // Lista vacía por defecto.
  addProducto: () => {}, // Función vacía por defecto.
  removeProducto: () => {}, // Función vacía por defecto.
  updateStock: () => {}, // Función vacía por defecto.
});

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [productosState, setProductosState] = useState<Producto[]>(() => {
    const savedProductos = localStorage.getItem('productos'); // Busca productos guardados en el navegador.
    return savedProductos ? JSON.parse(savedProductos) : productos; // Si hay guardados, los usa; si no, usa la lista inicial.
  });

  useEffect(() => {
    localStorage.setItem('productos', JSON.stringify(productosState)); // Convierte la lista a texto y la guarda.
  }, [productosState]); // Se ejecuta cuando productosState cambia.

  const addProducto = (product: Omit<Producto, 'id'>) => {
    const newId = Math.max(...productosState.map(p => p.id)) + 1; // Calcula un nuevo ID único.
    const newProduct: Producto = { ...product, id: newId }; // Crea el producto con el nuevo ID.
    setProductosState([...productosState, newProduct]); // Agrega el producto a la lista.
  };

  const removeProducto = (id: number) => {
    setProductosState(productosState.filter(p => p.id !== id)); // Filtra la lista, quitando el producto con ese ID.
  };

  const updateStock = (id: number, stock: number) => {
    setProductosState(productosState.map(p => p.id === id ? { ...p, stock } : p)); // Cambia el stock del producto con ese ID.
  };
  
  return (
    <ProductContext.Provider value={{ productos: productosState, addProducto, removeProducto, updateStock }}>
      {children} {/* Los componentes hijos van aquí. */}
    </ProductContext.Provider>
  );
};
