import Header from "./components/Header";
import Stats from "./components/Stats";
import Tabs from "./components/Tabs";
import Tables from "./components/Tables";
import Orders from "./components/Orders";
import Menu from "./components/Menu";
import NewOrderModal from "./components/NewOrderModal";
import { RestaurantProvider, useRestaurant } from "./context/RestaurantContext";

const Layout = () => {
  const { activeTab } = useRestaurant();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-7xl mx-auto p-6">
        <Stats />
        <Tabs />

        {activeTab === "tables" && <Tables />}
        {activeTab === "orders" && <Orders />}
        {activeTab === "menu" && <Menu />}
      </div>
      <NewOrderModal />
    </div>
  );
};

export default function App() {
  return (
    <RestaurantProvider>
      <Layout />
    </RestaurantProvider>
  );
}
