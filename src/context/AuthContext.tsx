import { createContext, useState, ReactNode, useEffect } from "react";

interface User {
  name: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => false,
  register: () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [registeredUsers, setRegisteredUsers] = useState<{ [email: string]: { name: string; password: string; role: string } }>(() => {
    const savedUsers = localStorage.getItem('registeredUsers');
    return savedUsers ? JSON.parse(savedUsers) : {
      "admin@fusionasiatica.com": { name: "Admin", password: "admin123", role: "admin" },
      "user@example.com": { name: "Usuario", password: "user123", role: "user" }
    };
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  const login = (email: string, password: string): boolean => {
    const registeredUser = registeredUsers[email];
    if (registeredUser && registeredUser.password === password) {
      setUser({ name: registeredUser.name, email, role: registeredUser.role });
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, password: string) => {
    if (registeredUsers[email]) {
      alert("El usuario ya existe");
      return;
    }
    const newUser = { name, password, role: "user" };
    setRegisteredUsers({ ...registeredUsers, [email]: newUser });
    setUser({ name, email, role: "user" });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
