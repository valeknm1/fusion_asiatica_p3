import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { Navbar } from './src/components/Navbar';
import { AuthContext } from './src/context/AuthContext';
import { CartContext } from './src/context/CartContext';

// Mock de AuthContext
const mockAuthContext = {
  user: null,
  login: vi.fn(),
  register: vi.fn(),
  logout: vi.fn(),
};

// Mock de CartContext
const mockCartContext = {
  cart: [],
  addToCart: vi.fn(),
  removeFromCart: vi.fn(),
  updateQuantity: vi.fn(),
  clearCart: vi.fn(),
};

// Wrapper para proporcionar contextos
const TestWrapper = ({ children, authValue = mockAuthContext, cartValue = mockCartContext }: { children: React.ReactNode; authValue?: any; cartValue?: any }) => (
  <BrowserRouter>
    <AuthContext.Provider value={authValue}>
      <CartContext.Provider value={cartValue}>
        {children}
      </CartContext.Provider>
    </AuthContext.Provider>
  </BrowserRouter>
);

describe('Navbar Test', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('Debe renderizar la marca correctamente', () => {
    render(
      <TestWrapper>
        <Navbar />
      </TestWrapper>
    );
    expect(screen.getByText('🍜 Fusión Asiática')).toBeInTheDocument();
  });

  test('Debe mostrar enlaces de navegación básicos', () => {
    render(
      <TestWrapper>
        <Navbar />
      </TestWrapper>
    );
    expect(screen.getByText('Inicio')).toBeInTheDocument();
    expect(screen.getByText('Menú')).toBeInTheDocument();
    expect(screen.getByText('Nosotros')).toBeInTheDocument();
    expect(screen.getByText('Contacto')).toBeInTheDocument();
  });

  test('Debe mostrar dropdown de autenticación cuando no hay usuario', () => {
    render(
      <TestWrapper>
        <Navbar />
      </TestWrapper>
    );
    expect(screen.getAllByText('Iniciar Sesión')).toHaveLength(2); // Uno en el toggle y uno en el dropdown
  });

  test('Debe mostrar opciones de login y registro en el dropdown', () => {
    render(
      <TestWrapper>
        <Navbar />
      </TestWrapper>
    );
    expect(screen.getByText('Registrarse')).toBeInTheDocument();
  });

  test('Debe mostrar el carrito vacío', () => {
    render(
      <TestWrapper>
        <Navbar />
      </TestWrapper>
    );
    const cartIcon = screen.getByText('🛒');
    expect(cartIcon).toBeInTheDocument();
    expect(screen.queryByRole('badge')).not.toBeInTheDocument();
  });

  test('Debe mostrar badge del carrito cuando hay productos', () => {
    const cartWithItems = { ...mockCartContext, cart: [{ id: 1, name: 'Test', image: '', price: 100, quantity: 2 }] };
    render(
      <TestWrapper cartValue={cartWithItems}>
        <Navbar />
      </TestWrapper>
    );
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  test('Debe mostrar nombre de usuario cuando está logueado', () => {
    const authWithUser = { ...mockAuthContext, user: { name: 'Juan', email: 'juan@example.com', role: 'user' } };
    render(
      <TestWrapper authValue={authWithUser}>
        <Navbar />
      </TestWrapper>
    );
    expect(screen.getByText('Juan')).toBeInTheDocument();
  });

  test('Debe mostrar enlace Admin cuando el usuario es admin', () => {
    const authWithAdmin = { ...mockAuthContext, user: { name: 'Admin', email: 'admin@example.com', role: 'admin' } };
    render(
      <TestWrapper authValue={authWithAdmin}>
        <Navbar />
      </TestWrapper>
    );
    expect(screen.getAllByText('Admin')).toHaveLength(2); // Uno en el enlace y uno en el dropdown
  });

  test('Debe llamar a logout cuando se hace clic en Cerrar sesión', async () => {
    const user = userEvent.setup();
    const authWithUser = { ...mockAuthContext, user: { name: 'Juan', email: 'juan@example.com', role: 'user' } };
    render(
      <TestWrapper authValue={authWithUser}>
        <Navbar />
      </TestWrapper>
    );

    // Simular clic en el dropdown
    const dropdownToggle = screen.getByText('Juan');
    await user.click(dropdownToggle);

    // Verificar que el botón de logout está presente
    const logoutButton = screen.getByText('Cerrar sesión');
    await user.click(logoutButton);

    expect(mockAuthContext.logout).toHaveBeenCalled();
  });
});
