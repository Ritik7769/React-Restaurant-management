import { createContext, useContext, useState } from "react";
import { initialTables, initialOrders, menuData } from "../data/initialData";

const RestaurantContext = createContext();
export const useRestaurant = () => useContext(RestaurantContext);

export const RestaurantProvider = ({ children }) => {
  const [tables, setTables] = useState(initialTables);
  const [orders, setOrders] = useState(initialOrders);
  const [menu] = useState(menuData);
  const [activeTab, setActiveTab] = useState("tables");
  const [showNewOrder, setShowNewOrder] = useState(false);

  const toggleTableStatus = (id) => {
    const statuses = ["available", "occupied", "reserved"];
    setTables(tables.map(t => {
      if (t.id === id) {
        const next = statuses[(statuses.indexOf(t.status)+1)%3];
        return { ...t, status: next };
      }
      return t;
    }));
  };

  const updateOrderStatus = (id) => {
    const statuses = ["preparing", "served", "completed"];
    setOrders(orders.map(o => {
      if (o.id === id) {
        const next = statuses[(statuses.indexOf(o.status)+1)%3];
        return { ...o, status: next };
      }
      return o;
    }));
  };

  return (
    <RestaurantContext.Provider value={{
      tables, orders, menu,
      activeTab, setActiveTab,
      showNewOrder, setShowNewOrder,
      setOrders, setTables,
      toggleTableStatus, updateOrderStatus
    }}>
      {children}
    </RestaurantContext.Provider>
  );
};
