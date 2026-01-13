import { Users, UtensilsCrossed, ClipboardList, DollarSign } from "lucide-react";
import { useRestaurant } from "../context/RestaurantContext";

export default function Stats() {
  const { tables, orders } = useRestaurant();

  const stats = {
    available: tables.filter(t => t.status === "available").length,
    occupied: tables.filter(t => t.status === "occupied").length,
    activeOrders: orders.filter(o => o.status !== "completed").length,
    revenue: orders.reduce((sum, o) => sum + o.total, 0)
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <Card title="Available Tables" value={stats.available} color="green" icon={<Users size={32} />} />
      <Card title="Occupied Tables" value={stats.occupied} color="red" icon={<UtensilsCrossed size={32} />} />
      <Card title="Active Orders" value={stats.activeOrders} color="orange" icon={<ClipboardList size={32} />} />
      <Card title="Today's Revenue" value={`$${stats.revenue.toFixed(2)}`} color="blue" icon={<DollarSign size={32} />} />
    </div>
  );
}

const Card = ({ title, value, icon, color }) => (
  <div className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
    <div>
      <p className="text-gray-500 text-sm">{title}</p>
      <p className={`text-2xl font-bold text-${color}-600`}>{value}</p>
    </div>
    <div className={`text-${color}-600`}>{icon}</div>
  </div>
);
