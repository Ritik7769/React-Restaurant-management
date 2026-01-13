import { Plus } from "lucide-react";
import { useRestaurant } from "../context/RestaurantContext";

export default function Tables() {
  const { tables, toggleTableStatus, setShowNewOrder } = useRestaurant();

  const color = (s) =>
    s === "available" ? "bg-green-100 text-green-800" :
    s === "occupied" ? "bg-red-100 text-red-800" :
    "bg-yellow-100 text-yellow-800";

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Table Management</h2>
        <button onClick={() => setShowNewOrder(true)} className="bg-orange-600 text-white px-4 py-2 rounded flex gap-2">
          <Plus /> New Order
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {tables.map(t => (
          <div key={t.id} className="border p-4 rounded-lg">
            <h3 className="font-bold">Table {t.number}</h3>
            <span className={`px-3 py-1 rounded-full text-xs ${color(t.status)}`}>{t.status}</span>
            <p>{t.seats} seats</p>
            <button onClick={() => toggleTableStatus(t.id)} className="w-full mt-2 bg-gray-100 py-2 rounded">
              Change Status
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
