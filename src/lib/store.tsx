"use client";

import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from "react";
import type { MenuItem, Order, Reservation, Translations } from "./types";

export type CartLine = { menuId: string; quantity: number };

export type MenuFormPayload = {
  name: string;
  nameTranslations: Translations;
  description: string;
  descriptionTranslations: Translations;
  price: number;
  imageUrl: string;
  category: string;
  isAvailable: boolean;
  isFeatured: boolean;
};

type Ctx = {
  // Menu (public, cached client-side)
  menu: MenuItem[];
  menuLoading: boolean;
  refreshMenu: () => Promise<void>;
  toggleMenuFlag: (id: string, key: "isAvailable" | "isFeatured", value: boolean) => Promise<void>;
  createMenu: (payload: MenuFormPayload) => Promise<MenuItem>;
  updateMenu: (id: string, patch: Partial<MenuFormPayload>) => Promise<MenuItem>;
  deleteMenu: (id: string) => Promise<void>;

  // Cart (local-only)
  cart: CartLine[];
  addToCart: (id: string) => void;
  decFromCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;

  // Orders (admin-only listing)
  orders: Order[];
  ordersLoading: boolean;
  refreshOrders: () => Promise<void>;
  createOrder: (payload: {
    customerName: string;
    serviceMode: "DINE_IN" | "TAKEAWAY";
    tableNumber?: string;
    phoneNumber?: string;
    items: { menuId: string; quantity: number }[];
  }) => Promise<Order>;
  setOrderStatus: (id: string, status: Order["status"]) => Promise<void>;
  fetchOrder: (id: string) => Promise<Order | null>;

  // Reservations
  reservations: Reservation[];
  reservationsLoading: boolean;
  refreshReservations: () => Promise<void>;
  createReservation: (payload: {
    customerName: string;
    phoneNumber: string;
    reservationDate: string;
    reservationTime: string;
    numberOfPeople: number;
  }) => Promise<Reservation>;
  setReservationStatus: (id: string, status: Reservation["status"]) => Promise<void>;
  fetchReservation: (id: string) => Promise<Reservation | null>;
  trackReservation: (code: string) => Promise<Reservation | null>;
};

const StoreContext = createContext<Ctx | null>(null);

const KEY_CART = "warteg-cart";

function loadCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY_CART);
    return raw ? (JSON.parse(raw) as CartLine[]) : [];
  } catch {
    return [];
  }
}

async function jsonOrThrow<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let msg = res.statusText;
    try {
      const body = await res.json();
      msg = body?.error ?? msg;
    } catch {}
    throw new Error(msg);
  }
  return (await res.json()) as T;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [menuLoading, setMenuLoading] = useState(true);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [reservationsLoading, setReservationsLoading] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate cart + initial menu fetch
  useEffect(() => {
    setCart(loadCart());
    setHydrated(true);
    refreshMenu();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (hydrated && typeof window !== "undefined") {
      localStorage.setItem(KEY_CART, JSON.stringify(cart));
    }
  }, [cart, hydrated]);

  const refreshMenu = useCallback(async () => {
    setMenuLoading(true);
    try {
      const data = await jsonOrThrow<MenuItem[]>(await fetch("/api/menu", { cache: "no-store" }));
      setMenu(data);
    } catch (e) {
      console.error("refreshMenu", e);
    } finally {
      setMenuLoading(false);
    }
  }, []);

  const toggleMenuFlag: Ctx["toggleMenuFlag"] = async (id, key, value) => {
    // optimistic
    setMenu((prev) => prev.map((m) => (m.id === id ? { ...m, [key]: value } : m)));
    try {
      await jsonOrThrow(
        await fetch(`/api/menu/${id}`, {
          method: "PATCH",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ [key]: value }),
        })
      );
    } catch (e) {
      console.error("toggleMenuFlag", e);
      await refreshMenu();
    }
  };

  const createMenu: Ctx["createMenu"] = async (payload) => {
    const created = await jsonOrThrow<MenuItem>(
      await fetch("/api/menu", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      })
    );
    setMenu((prev) => [...prev, created]);
    return created;
  };

  const updateMenu: Ctx["updateMenu"] = async (id, patch) => {
    const updated = await jsonOrThrow<MenuItem>(
      await fetch(`/api/menu/${id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(patch),
      })
    );
    setMenu((prev) => prev.map((m) => (m.id === id ? updated : m)));
    return updated;
  };

  const deleteMenu: Ctx["deleteMenu"] = async (id) => {
    await jsonOrThrow(
      await fetch(`/api/menu/${id}`, { method: "DELETE" })
    );
    setMenu((prev) => prev.filter((m) => m.id !== id));
  };

  // Cart ops
  const addToCart = (id: string) =>
    setCart((prev) => {
      const ex = prev.find((p) => p.menuId === id);
      return ex
        ? prev.map((p) => (p.menuId === id ? { ...p, quantity: p.quantity + 1 } : p))
        : [...prev, { menuId: id, quantity: 1 }];
    });
  const decFromCart = (id: string) =>
    setCart((prev) =>
      prev
        .map((p) => (p.menuId === id ? { ...p, quantity: p.quantity - 1 } : p))
        .filter((p) => p.quantity > 0)
    );
  const removeFromCart = (id: string) => setCart((prev) => prev.filter((p) => p.menuId !== id));
  const clearCart = () => setCart([]);

  // Orders
  const refreshOrders = useCallback(async () => {
    setOrdersLoading(true);
    try {
      const data = await jsonOrThrow<Order[]>(await fetch("/api/orders", { cache: "no-store" }));
      setOrders(data);
    } catch (e) {
      console.error("refreshOrders", e);
    } finally {
      setOrdersLoading(false);
    }
  }, []);

  const createOrder: Ctx["createOrder"] = async (payload) => {
    const created = await jsonOrThrow<Order>(
      await fetch("/api/orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      })
    );
    return created;
  };

  const setOrderStatus = async (id: string, status: Order["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    try {
      await jsonOrThrow(
        await fetch(`/api/orders/${id}`, {
          method: "PATCH",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ status }),
        })
      );
    } catch (e) {
      console.error("setOrderStatus", e);
      await refreshOrders();
    }
  };

  const fetchOrder = async (id: string) => {
    try {
      return await jsonOrThrow<Order>(await fetch(`/api/orders/${id}`, { cache: "no-store" }));
    } catch {
      return null;
    }
  };

  // Reservations
  const refreshReservations = useCallback(async () => {
    setReservationsLoading(true);
    try {
      const data = await jsonOrThrow<Reservation[]>(
        await fetch("/api/reservations", { cache: "no-store" })
      );
      setReservations(data);
    } catch (e) {
      console.error("refreshReservations", e);
    } finally {
      setReservationsLoading(false);
    }
  }, []);

  const createReservation: Ctx["createReservation"] = async (payload) => {
    return jsonOrThrow<Reservation>(
      await fetch("/api/reservations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      })
    );
  };

  const setReservationStatus = async (id: string, status: Reservation["status"]) => {
    setReservations((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    try {
      await jsonOrThrow(
        await fetch(`/api/reservations/${id}`, {
          method: "PATCH",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ status }),
        })
      );
    } catch (e) {
      console.error("setReservationStatus", e);
      await refreshReservations();
    }
  };

  const fetchReservation = async (id: string) => {
    try {
      return await jsonOrThrow<Reservation>(
        await fetch(`/api/reservations/${id}`, { cache: "no-store" })
      );
    } catch {
      return null;
    }
  };

  const trackReservation = async (code: string) => {
    try {
      return await jsonOrThrow<Reservation>(
        await fetch(`/api/reservations/track/${encodeURIComponent(code)}`, { cache: "no-store" })
      );
    } catch {
      return null;
    }
  };

  return (
    <StoreContext.Provider
      value={{
        menu,
        menuLoading,
        refreshMenu,
        toggleMenuFlag,
        createMenu,
        updateMenu,
        deleteMenu,
        cart,
        addToCart,
        decFromCart,
        removeFromCart,
        clearCart,
        orders,
        ordersLoading,
        refreshOrders,
        createOrder,
        setOrderStatus,
        fetchOrder,
        reservations,
        reservationsLoading,
        refreshReservations,
        createReservation,
        setReservationStatus,
        fetchReservation,
        trackReservation,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
