export type Tenant = {
  id: string;
  name: string;
  branch: Branch;
  tagline: string;
  primaryColor: string;
  heroImage: string;
};

export type Branch = {
  id: string;
  name: string;
  qrCode: string;
  address: string;
  tables: RestaurantTable[];
};

export type RestaurantTable = {
  id: string;
  label: string;
  capacity: number;
};

export type MenuItem = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  isVeg: boolean;
  isChefPick?: boolean;
  isAvailable: boolean;
};

export type Cart = Record<number, number>;

export type OrderItem = {
  menuItemId: number;
  name: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type Order = {
  id: string;
  tenantId: string;
  branchId: string;
  tableId: string;
  tableLabel: string;
  items: OrderItem[];
  totalAmount: number;
  status: "Placed" | "Accepted" | "Preparing" | "Ready" | "Served";
  createdAt: string;
};
