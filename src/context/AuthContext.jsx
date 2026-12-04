/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext(null);

const STORAGE_KEY = "abcos_user";
const ORDERS_KEY = "abcos_orders";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDERS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  const login = (email) => {
    const derivedName =
      email.split("@")[0].replace(/[^a-zA-Z ]/g, " ").trim() || "Customer";
    const loggedUser = {
      id: "usr-" + Date.now().toString(36),
      name: derivedName,
      email,
      phone: ""
    };
    setUser(loggedUser);
    return { success: true, user: loggedUser };
  };

  const register = ({ name, email, phone }) => {
    const newUser = {
      id: "usr-" + Date.now().toString(36),
      name: name || "Customer",
      email,
      phone: phone || ""
    };
    setUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
  };

  const addOrder = (orderData) => {
    const newOrder = {
      id: "ORD-" + Math.floor(10000 + Math.random() * 90000),
      date: new Date().toISOString().split("T")[0],
      status: "Processing",
      ...orderData
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        orders,
        login,
        register,
        logout,
        addOrder
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
