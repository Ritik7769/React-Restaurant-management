import { useState } from "react";
import { X } from "lucide-react";
import { useRestaurant } from "../context/RestaurantContext";

export default function NewOrderModal() {
  const { showNewOrder, setShowNewOrder, tables, menu, setOrders, orders, setTables } = useRestaurant();
  const [table, setTable] = useState("");
  const [items, setItems] = useState([]);

  if (!showNewOrder) return null;

  const createOrder = () => {
    const total = items.reduce((s,id)=> s + menu.find(m=>m.id===id).price,0);
    const id = orders.length + 1;

    setOrders([...orders,{ id, table, items: items.map(i=>menu.find(m=>m.id===i).name), total, status:"preparing", time:"0 min"}]);
    setTables(tables.map(t=> t.number===table ? {...t,status:"occupied",currentOrder:id}:t));
    setShowNewOrder(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded w-96">
        <div className="flex justify-between">
          <h2 className="font-bold">New Order</h2>
          <X onClick={()=>setShowNewOrder(false)} />
        </div>

        <select className="w-full border p-2 my-3" onChange={e=>setTable(Number(e.target.value))}>
          <option>Select Table</option>
          {tables.filter(t=>t.status==="available").map(t=>(
            <option key={t.id} value={t.number}>Table {t.number}</option>
          ))}
        </select>

        {menu.map(m=>(
          <label key={m.id} className="flex gap-2">
            <input type="checkbox" onChange={()=>setItems([...items,m.id])}/>
            {m.name}
          </label>
        ))}

        <button onClick={createOrder} className="bg-orange-600 text-white w-full mt-4 py-2 rounded">
          Create Order
        </button>
      </div>
    </div>
  );
}
