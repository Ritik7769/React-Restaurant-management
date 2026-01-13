import { useRestaurant } from "../context/RestaurantContext";

export default function Tabs() {
  const { activeTab, setActiveTab } = useRestaurant();

  const btn = (tab) =>
    `px-6 py-3 font-medium ${activeTab === tab ? "border-b-2 border-orange-600 text-orange-600" : "text-gray-600"}`;

  return (
    <div className="bg-white rounded-lg shadow mb-6 flex border-b">
      <button onClick={() => setActiveTab("tables")} className={btn("tables")}>Tables</button>
      <button onClick={() => setActiveTab("orders")} className={btn("orders")}>Orders</button>
      <button onClick={() => setActiveTab("menu")} className={btn("menu")}>Menu</button>
    </div>
  );
}
