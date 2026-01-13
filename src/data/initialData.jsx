export const initialTables = [
  { id: 1, number: 1, seats: 4, status: 'available', currentOrder: null },
  { id: 2, number: 2, seats: 2, status: 'occupied', currentOrder: 1 },
  { id: 3, number: 3, seats: 6, status: 'reserved', currentOrder: null },
  { id: 4, number: 4, seats: 4, status: 'available', currentOrder: null },
  { id: 5, number: 5, seats: 8, status: 'occupied', currentOrder: 2 },
  { id: 6, number: 6, seats: 2, status: 'available', currentOrder: null },
];

export const initialOrders = [
  { id: 1, table: 2, items: ['Burger', 'Fries', 'Coke'], total: 25.50, status: 'preparing', time: '10 min' },
  { id: 2, table: 5, items: ['Pasta', 'Salad', 'Wine'], total: 45.00, status: 'served', time: '5 min' },
];

export const menuData = [
  { id: 1, name: 'Burger', category: 'Main', price: 12.99 },
  { id: 2, name: 'Pasta', category: 'Main', price: 15.99 },
  { id: 3, name: 'Salad', category: 'Starter', price: 8.99 },
  { id: 4, name: 'Fries', category: 'Side', price: 4.99 },
  { id: 5, name: 'Coke', category: 'Drink', price: 2.99 },
  { id: 6, name: 'Wine', category: 'Drink', price: 18.99 },
  { id: 7, name: 'Steak', category: 'Main', price: 28.99 },
  { id: 8, name: 'Ice Cream', category: 'Dessert', price: 6.99 },
];
