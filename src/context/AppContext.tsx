"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { AppState, Order, User } from "@/lib/types";
import { MOCK_ORDERS, MOCK_STORES } from "@/lib/mockData";

interface AppContextType extends AppState {
  login: (user: User) => void;
  logout: () => void;
  markAsShipped: (orderId: string, trackingNumber?: string) => void;
  connectStore: (storeName: string, shopifyUrl: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [stores] = useState(MOCK_STORES);

  const login = useCallback((user: User) => {
    setCurrentUser(user);
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const markAsShipped = useCallback(
    (orderId: string, trackingNumber?: string) => {
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId
            ? {
                ...order,
                fulfillment_status: "shipped",
                tracking_number:
                  trackingNumber ||
                  `CN${Math.random().toString().slice(2, 12)}HK`,
                shipped_at: new Date().toISOString(),
              }
            : order
        )
      );
    },
    []
  );

  const connectStore = useCallback(
    (storeName: string, shopifyUrl: string) => {
      console.log("Connecting store:", storeName, shopifyUrl);
    },
    []
  );

  return (
    <AppContext.Provider
      value={{
        currentUser,
        stores,
        orders,
        isAuthenticated: !!currentUser,
        login,
        logout,
        markAsShipped,
        connectStore,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
}
