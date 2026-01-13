import { useRestaurant } from "../context/RestaurantContext";

export default function Menu() {
  const { menu } = useRestaurant();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {menu.map(m => (
        <div key={m.id} className="flex justify-between bg-gray-100 p-3 rounded">
          <span>{m.name}</span>
          <span>${m.price.toFixed(2)}</span>
        </div>
      ))}
    </div>
  );
}
