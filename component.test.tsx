import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { ProductCard } from './src/components/ProductCard';
import { CartContext } from './src/context/CartContext';

// Mock del CartContext
const mockAddToCart = vi.fn();
vi.mock('./src/context/CartContext', () => ({
  CartContext: {
    Provider: ({ children }: { children: React.ReactNode }) => children,
    Consumer: ({ children }: { children: (value: any) => React.ReactNode }) => children(mockAddToCart),
  },
}));

// Mock del useContext para devolver el mockAddToCart
vi.mock('react', async () => {
  const actualReact = await vi.importActual('react');
  return {
    ...actualReact,
    useContext: vi.fn(() => ({ addToCart: mockAddToCart })),
  };
});

describe('ProductCard Test', () => {
  const mockProduct = {
    id: 1,
    name: 'Sushi',
    image: '/img/sushi.jpeg',
    price: 15000,
    ingredients: ['Arroz', 'Pescado', 'Algas'],
    category: 'Japonesa',
    stock: 10,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('Se debe renderizar correctamente', () => {
    render(<ProductCard {...mockProduct} />);
    expect(screen.getByText('Sushi')).toBeInTheDocument();
  });

  test('Debe mostrar el nombre del producto', () => {
    render(<ProductCard {...mockProduct} />);
    expect(screen.getByText('Sushi')).toBeInTheDocument();
  });

  test('Debe mostrar el precio formateado correctamente', () => {
    render(<ProductCard {...mockProduct} />);
    expect(screen.getByText('$15.000')).toBeInTheDocument();
  });

  test('Debe mostrar los ingredientes como badges', () => {
    render(<ProductCard {...mockProduct} />);
    expect(screen.getByText('Arroz')).toBeInTheDocument();
    expect(screen.getByText('Pescado')).toBeInTheDocument();
    expect(screen.getByText('Algas')).toBeInTheDocument();
  });

  test('Debe renderizar la imagen con src y alt correctos', () => {
    render(<ProductCard {...mockProduct} />);
    const img = screen.getByAltText('Sushi');
    expect(img).toHaveAttribute('src', '/img/sushi.jpeg');
  });

  test('Debe llamar a addToCart cuando se hace clic en el botón', async () => {
    const user = userEvent.setup();
    render(<ProductCard {...mockProduct} />);
    const button = screen.getByRole('button', { name: /agregar/i });
    await user.click(button);
    expect(mockAddToCart).toHaveBeenCalledWith(mockProduct);
  });
});
