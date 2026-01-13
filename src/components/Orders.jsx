import { Check, Clock } from "lucide-react";
import { useRestaurant } from "../context/RestaurantContext";

export default function Orders() {
  const { orders, updateOrderStatus } = useRestaurant();

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Orders</h2>
      {orders.map(o => (
        <div key={o.id} className="border p-4 rounded mb-3">
          <h3 className="font-bold">Order #{o.id} - Table {o.table}</h3>
          <p>{o.items.join(", ")}</p>
          <p>${o.total.toFixed(2)}</p>
          <p className="text-sm flex gap-1"><Clock size={14}/> {o.time}</p>
          <button onClick={() => updateOrderStatus(o.id)} className="bg-orange-600 text-white px-4 py-2 rounded mt-2 flex gap-2">
            <Check size={16}/> Update Status
          </button>
        </div>
      ))}
    </div>
  );
}
