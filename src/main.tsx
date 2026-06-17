import { StrictMode, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { AppHeader } from "./components/AppHeader";
import { CartBar } from "./components/CartBar";
import { Hero } from "./components/Hero";
import { KitchenBoard } from "./components/KitchenBoard";
import { MenuCard } from "./components/MenuCard";
import { MenuToolbar } from "./components/MenuToolbar";
import { OrderConfirmation } from "./components/OrderConfirmation";
import { TableSelector } from "./components/TableSelector";
import { menuItems, tenant } from "./data/mockBranch";
import type { Cart, Order } from "./types";
import "./styles.css";

const categories = ["All", ...Array.from(new Set(menuItems.map((item) => item.category)))];
const orderStorageKey = "qr-order-platform-orders";

function readStoredOrders(): Order[] {
  const storedOrders = window.localStorage.getItem(orderStorageKey);

  if (!storedOrders) {
    return [];
  }

  return JSON.parse(storedOrders) as Order[];
}

function saveStoredOrders(orders: Order[]) {
  window.localStorage.setItem(orderStorageKey, JSON.stringify(orders));
}

function App() {
  const [currentView, setCurrentView] = useState<"customer" | "kitchen">("customer");
  const [selectedTableId, setSelectedTableId] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [cart, setCart] = useState<Cart>({});
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [orders, setOrders] = useState<Order[]>(readStoredOrders);

  const selectedTable = tenant.branch.tables.find((table) => table.id === selectedTableId);

  const visibleItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchText.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchText]);

  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  const cartTotal = Object.entries(cart).reduce((total, [itemId, quantity]) => {
    const item = menuItems.find((menuItem) => menuItem.id === Number(itemId));
    return total + (item ? item.price * quantity : 0);
  }, 0);

  function addItem(itemId: number) {
    setCart((currentCart) => ({
      ...currentCart,
      [itemId]: (currentCart[itemId] ?? 0) + 1
    }));
  }

  function removeItem(itemId: number) {
    setCart((currentCart) => {
      const nextQuantity = (currentCart[itemId] ?? 0) - 1;
      const nextCart = { ...currentCart };

      if (nextQuantity <= 0) {
        delete nextCart[itemId];
      } else {
        nextCart[itemId] = nextQuantity;
      }

      return nextCart;
    });
  }

  function placeOrder() {
    if (!selectedTable || cartCount === 0) {
      return;
    }

    const orderItems = Object.entries(cart).flatMap(([itemId, quantity]) => {
      const item = menuItems.find((menuItem) => menuItem.id === Number(itemId));

      if (!item) {
        return [];
      }

      return [{
        menuItemId: item.id,
        name: item.name,
        quantity,
        unitPrice: item.price,
        lineTotal: item.price * quantity
      }];
    });

    const order: Order = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      tenantId: tenant.id,
      branchId: tenant.branch.id,
      tableId: selectedTable.id,
      tableLabel: selectedTable.label,
      items: orderItems,
      totalAmount: cartTotal,
      status: "Placed",
      createdAt: new Date().toISOString()
    };

    setPlacedOrder(order);
    setOrders((currentOrders) => {
      const nextOrders = [order, ...currentOrders];
      saveStoredOrders(nextOrders);
      return nextOrders;
    });
    setCart({});
  }

  function startNewOrder() {
    setPlacedOrder(null);
  }

  function updateOrderStatus(orderId: string, status: Order["status"]) {
    setOrders((currentOrders) => {
      const nextOrders = currentOrders.map((order) => (
        order.id === orderId ? { ...order, status } : order
      ));
      saveStoredOrders(nextOrders);
      return nextOrders;
    });
  }

  return (
    <main
      className="app-shell"
      style={{ "--brand-color": tenant.primaryColor, "--hero-image": `url(${tenant.heroImage})` } as React.CSSProperties}
    >
      <AppHeader currentView={currentView} onChangeView={setCurrentView} />

      {currentView === "kitchen" ? (
        <KitchenBoard orders={orders} onUpdateStatus={updateOrderStatus} />
      ) : (
        <>
          <Hero tenant={tenant} />

          <TableSelector
            tables={tenant.branch.tables}
            selectedTableId={selectedTableId}
            onSelectTable={setSelectedTableId}
          />

          {placedOrder ? (
            <OrderConfirmation order={placedOrder} onStartNewOrder={startNewOrder} />
          ) : (
            <>
              <MenuToolbar
                categories={categories}
                selectedCategory={selectedCategory}
                searchText={searchText}
                onSelectCategory={setSelectedCategory}
                onSearchTextChange={setSearchText}
              />

              <section className="menu-grid" aria-label="Menu items">
                {visibleItems.map((item) => (
                  <MenuCard
                    item={item}
                    key={item.id}
                    quantity={cart[item.id] ?? 0}
                    onAdd={addItem}
                    onRemove={removeItem}
                  />
                ))}
              </section>

              <CartBar
                selectedTableLabel={selectedTable?.label ?? ""}
                cartCount={cartCount}
                cartTotal={cartTotal}
                onPlaceOrder={placeOrder}
              />
            </>
          )}
        </>
      )}
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
